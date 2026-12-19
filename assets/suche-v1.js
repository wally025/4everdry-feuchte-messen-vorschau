/* Suche für 4everDry: läuft nur im Browser, kein Dienst von außen, keine Cookies. */
(function () {
  "use strict";

  var INDEX_URL = "/suche-index.json";
  var MAX_PANEL = 8;
  var MAX_SEITE = 40;
  var VORSCHLAEGE = ["Keller", "Fassade", "Balkon", "Schimmel", "Putz", "Salze"];
  var LUPE =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

  var seiten = null;
  var ladeVersuch = null;

  /* Kleinschreibung, ä→ae, ß→ss, Akzente weg, alles außer Buchstaben und Ziffern wird zum Leerzeichen. */
  function falten(text) {
    return text
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function laden() {
    if (!ladeVersuch) {
      ladeVersuch = fetch(INDEX_URL, { cache: "no-cache" })
        .then(function (antwort) {
          if (!antwort.ok) throw new Error("Index " + antwort.status);
          return antwort.json();
        })
        .then(function (liste) {
          seiten = liste.map(function (s) {
            return {
              seite: s,
              titel: falten(s.t + " " + s.u),
              text: falten(s.d),
              abschnitte: s.h.map(function (h) { return falten(h[0]); }),
              woerter: falten(s.k)
            };
          });
        })
        .catch(function (fehler) {
          ladeVersuch = null;
          throw fehler;
        });
    }
    return ladeVersuch;
  }

  /* Wortanfang zählt mehr als eine Stelle mitten im Wort. */
  function gewicht(text, wort, anfang, mitte) {
    if ((" " + text).indexOf(" " + wort) >= 0) return anfang;
    return text.indexOf(wort) >= 0 ? mitte : 0;
  }

  function besteTreffer(s, woerter) {
    var summe = 0;
    for (var i = 0; i < woerter.length; i++) {
      var w = woerter[i];
      var imAbschnitt = 0;
      for (var j = 0; j < s.abschnitte.length; j++) {
        imAbschnitt = Math.max(imAbschnitt, gewicht(s.abschnitte[j], w, 5, 3));
      }
      var punkte = Math.max(
        gewicht(s.titel, w, 10, 6),
        imAbschnitt,
        gewicht(s.text, w, 4, 2),
        gewicht(s.woerter, w, 2, 1)
      );
      if (!punkte) return null;
      summe += punkte;
    }
    return summe - (s.seite.f ? 3 : 0);
  }

  function abschnittZu(s, woerter) {
    for (var j = 0; j < s.abschnitte.length; j++) {
      var passt = woerter.every(function (w) { return s.abschnitte[j].indexOf(w) >= 0; });
      if (passt && s.abschnitte[j] !== s.titel) return s.seite.h[j];
    }
    return null;
  }

  function suchen(anfrage) {
    var woerter = falten(anfrage).split(" ").filter(Boolean);
    if (!woerter.length || woerter.join("").length < 2) return [];
    var treffer = [];
    seiten.forEach(function (s) {
      var punkte = besteTreffer(s, woerter);
      if (punkte !== null) treffer.push({ seite: s.seite, punkte: punkte, abschnitt: abschnittZu(s, woerter) });
    });
    treffer.sort(function (a, b) { return b.punkte - a.punkte; });
    return treffer;
  }

  function el(name, klasse, text) {
    var knoten = document.createElement(name);
    if (klasse) knoten.className = klasse;
    if (text) knoten.textContent = text;
    return knoten;
  }

  function link(klasse, href, text) {
    var a = el("a", klasse, text);
    a.href = href;
    return a;
  }

  function zeigeTreffer(liste, treffer, grenze, anfrage) {
    treffer.slice(0, grenze).forEach(function (t, i) {
      var punkt = el("li");
      var a = link("suche-treffer", t.seite.u);
      a.id = liste.id + "-" + i;
      a.appendChild(el("strong", "", t.seite.t));
      if (t.seite.f) a.appendChild(el("em", "", "Für Fachbetriebe"));
      a.appendChild(el("span", "", t.seite.d));
      punkt.appendChild(a);
      if (t.abschnitt) {
        punkt.appendChild(link("suche-abschnitt", t.seite.u + "#" + t.abschnitt[1], "Abschnitt: " + t.abschnitt[0]));
      }
      liste.appendChild(punkt);
    });
    if (treffer.length > grenze) {
      var rest = el("li");
      rest.appendChild(link("suche-alle", "/suche/?q=" + encodeURIComponent(anfrage), "Alle " + treffer.length + " Treffer anzeigen"));
      liste.appendChild(rest);
    }
  }

  /* Eingabe, Statuszeile und Trefferliste verbinden. Bei leerer Eingabe erscheinen Stichwort-Knöpfe. */
  function verbinden(eingabe, status, liste, grenze) {
    var aktiv = -1;

    function links() { return liste.querySelectorAll("a"); }

    function markieren(neu) {
      var alle = links();
      if (aktiv >= 0 && alle[aktiv]) alle[aktiv].classList.remove("ist-aktiv");
      aktiv = alle.length ? (neu + alle.length) % alle.length : -1;
      if (aktiv >= 0) {
        alle[aktiv].classList.add("ist-aktiv");
        alle[aktiv].scrollIntoView({ block: "nearest" });
        eingabe.setAttribute("aria-activedescendant", alle[aktiv].id || "");
      } else {
        eingabe.removeAttribute("aria-activedescendant");
      }
    }

    function aktualisieren() {
      var anfrage = eingabe.value.trim();
      liste.textContent = "";
      aktiv = -1;
      eingabe.removeAttribute("aria-activedescendant");
      if (!anfrage) {
        status.textContent = "";
        zeigeVorschlaege();
        return;
      }
      laden().then(function () {
        if (eingabe.value.trim() !== anfrage) return;
        var treffer = suchen(anfrage);
        liste.textContent = "";
        if (!treffer.length) {
          status.textContent = falten(anfrage).length < 2
            ? "Bitte geben Sie mindestens zwei Zeichen ein."
            : "Keine Treffer für „" + anfrage + "“. Versuchen Sie ein kürzeres Wort.";
          var punkt = el("li");
          punkt.appendChild(link("suche-alle", "/ratgeber/", "Alle Ratgeberseiten ansehen"));
          liste.appendChild(punkt);
          return;
        }
        status.textContent = treffer.length === 1 ? "1 Treffer" : treffer.length + " Treffer";
        zeigeTreffer(liste, treffer, grenze, anfrage);
      }, function () {
        status.textContent = "Die Suche ist gerade nicht erreichbar. Die Ratgeberseiten finden Sie unter Ratgeber.";
      });
    }

    function zeigeVorschlaege() {
      var punkt = el("li", "suche-vorschlaege");
      punkt.appendChild(el("span", "", "Zum Beispiel:"));
      VORSCHLAEGE.forEach(function (wort) {
        var knopf = el("button", "", wort);
        knopf.type = "button";
        knopf.addEventListener("click", function () {
          eingabe.value = wort;
          aktualisieren();
          eingabe.focus();
        });
        punkt.appendChild(knopf);
      });
      liste.appendChild(punkt);
    }

    eingabe.addEventListener("input", aktualisieren);
    eingabe.addEventListener("keydown", function (ereignis) {
      if (ereignis.key === "ArrowDown" || ereignis.key === "ArrowUp") {
        if (!links().length) return;
        ereignis.preventDefault();
        markieren(aktiv + (ereignis.key === "ArrowDown" ? 1 : -1));
      } else if (ereignis.key === "Enter") {
        var gewaehlt = links()[aktiv];
        if (gewaehlt) {
          ereignis.preventDefault();
          window.location.href = gewaehlt.href;
        } else if (!eingabe.value.trim()) {
          ereignis.preventDefault();
        }
      }
    });
    return aktualisieren;
  }

  function feld(id) {
    var eingabe = el("input");
    eingabe.type = "search";
    eingabe.id = id;
    eingabe.name = "q";
    eingabe.placeholder = "Stichwort eingeben, z. B. Keller";
    eingabe.autocomplete = "off";
    eingabe.setAttribute("enterkeyhint", "search");
    eingabe.setAttribute("aria-label", "Suche in 4everdry.de");
    return eingabe;
  }

  function kopfSuche() {
    var kopf = document.querySelector(".header");
    var innen = document.querySelector(".header-inner");
    if (!kopf || !innen) return;

    var knopf = el("button", "suche-knopf");
    knopf.type = "button";
    knopf.setAttribute("aria-label", "Suche öffnen");
    knopf.setAttribute("aria-expanded", "false");
    knopf.setAttribute("aria-controls", "suche-panel");
    knopf.innerHTML = LUPE;
    var nav = innen.querySelector(".nav");
    if (nav) nav.after(knopf);
    else innen.appendChild(knopf);

    var panel = el("div", "suche-panel");
    panel.id = "suche-panel";
    panel.hidden = true;
    var rahmen = el("div", "suche-innen");
    var formular = el("form", "suche-feld");
    formular.action = "/suche/";
    formular.method = "get";
    formular.setAttribute("role", "search");
    var eingabe = feld("suche-eingabe");
    var zu = el("button", "suche-zu", "Schließen");
    zu.type = "button";
    formular.append(eingabe, zu);
    var status = el("p", "suche-status");
    status.setAttribute("aria-live", "polite");
    var liste = el("ul", "suche-liste");
    liste.id = "suche-treffer-panel";
    eingabe.setAttribute("aria-controls", liste.id);
    rahmen.append(formular, status, liste);
    panel.appendChild(rahmen);
    kopf.appendChild(panel);

    var aktualisieren = verbinden(eingabe, status, liste, MAX_PANEL);

    function oeffnen() {
      panel.hidden = false;
      kopf.classList.add("suche-offen");
      document.body.classList.add("suche-sperre");
      knopf.setAttribute("aria-expanded", "true");
      eingabe.focus();
      laden().catch(function () {});
      aktualisieren();
    }

    function schliessen(zurueck) {
      panel.hidden = true;
      kopf.classList.remove("suche-offen");
      document.body.classList.remove("suche-sperre");
      knopf.setAttribute("aria-expanded", "false");
      if (zurueck) knopf.focus();
    }

    knopf.addEventListener("click", function () {
      if (panel.hidden) oeffnen();
      else schliessen(true);
    });
    zu.addEventListener("click", function () { schliessen(true); });
    document.addEventListener("keydown", function (ereignis) {
      if (ereignis.key === "Escape" && !panel.hidden) schliessen(true);
    });
    document.addEventListener("click", function (ereignis) {
      if (!panel.hidden && !kopf.contains(ereignis.target)) schliessen(false);
    });
  }

  function suchSeite(seite) {
    var eingabe = seite.querySelector("input[type=search]");
    var status = seite.querySelector(".suche-status");
    var liste = seite.querySelector(".suche-liste");
    var aktualisieren = verbinden(eingabe, status, liste, MAX_SEITE);
    eingabe.value = new URLSearchParams(window.location.search).get("q") || "";
    aktualisieren();
  }

  kopfSuche();
  var seite = document.querySelector("[data-suche-seite]");
  if (seite) suchSeite(seite);
})();
