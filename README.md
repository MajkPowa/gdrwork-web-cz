# GDR WORK

Statická prezentace GDR WORK s.r.o. pro GitHub Pages. Navigace a média používají relativní cesty a fungují i na projektové adrese pod názvem repozitáře.

## Úpravy

Společná hlavička a zápatí jsou v `layout.html`. Domovská stránka je v `home.html`, obsah ostatních stránek ve `fragments/`. Nové profese jsou v `fragments/services.html` v sekci `profese`. Obrázky, videa a font jsou v `assets/`.

Po úpravě spusťte `python build.py`. Pro místní náhled spusťte `python -m http.server 8080 --directory docs`. GitHub Pages publikuje složku `/docs` z větve `main`.

Hodnota `PUBLIC_DOMAIN` v `build.py` určuje obsah `docs/CNAME`, kanonickou adresu každé stránky a návratovou adresu obou formulářů pro návštěvníky bez JavaScriptu. Při zapnutém JavaScriptu vede návrat na děkovací stránku stejného webu, ze kterého návštěvník formulář odeslal.

## Kontakt

Oba formuláře odesílají zprávu přes FormSubmit na jednatel@gdrwork.cz. Používají přímý HTML POST a po úspěšném předání přesměrují na českou stránku s poděkováním. Fungují také se zakázaným JavaScriptem. Při prvním použití může FormSubmit vyžadovat od příjemce potvrzení aktivačního e-mailu.

## Původ vzhledu

Rekonstrukce firemního webu vychází z veřejně archivovaných verzí [domovské stránky](https://web.archive.org/web/20260516234029/https://www.gdrwork.cz/), [staršího rozvržení](https://web.archive.org/web/20241123121352/https://www.gdrwork.cz/), [služeb](https://web.archive.org/web/20260311182709/https://www.gdrwork.cz/services) a [projektů](https://web.archive.org/web/20260311191746/https://www.gdrwork.cz/projects).
