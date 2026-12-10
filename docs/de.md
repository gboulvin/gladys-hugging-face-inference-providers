# Hugging Face Inference

Nutzen Sie tausende offene Modelle von Hugging Face Inference Providers als KI-Assistent von Gladys.

## Installation

Öffnen Sie in Gladys **Integrationen** und dann den Store der externen Integrationen. Suchen Sie **Hugging Face Inference** und klicken Sie auf **Installieren**. Warten Sie, bis der Container gestartet ist.

## Konfiguration

1. Erstellen Sie auf [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) ein Zugriffstoken mit der Berechtigung, Inference Providers aufzurufen.
2. Öffnen Sie den Tab **Konfiguration** der Integration und fügen Sie das Token ein.
3. Wählen Sie das **Modell** (ein Chat-Modell; für die Gerätesteuerung sind Tool-Aufrufe nötig). Optional: ein kleineres **schnelles Modell** zum Weiterleiten jeder Anfrage, die **Anbieterauswahl** (am schnellsten, am günstigsten oder Ihre Hugging-Face-Einstellungen) und die **Temperatur**.
4. Speichern Sie und wählen Sie diese Integration dann in den KI-Einstellungen von Gladys aus.

## Nutzung

Nach der Auswahl beantwortet Ihr Hugging-Face-Modell jede KI-Anfrage von Gladys (Chat, Intent-Erkennung, Szenenaktion `ai.ask`, Wochenübersicht). Ist Hugging Face nicht erreichbar, meldet Gladys das, statt auf einen anderen Anbieter auszuweichen.

## Datenschutz

Die Integration nutzt die Cloud: Chat-Nachrichten, Verlauf und die als Tool-Ergebnisse zurückgegebenen Gerätezustände werden an Hugging Face und den Inferenzanbieter des Modells übertragen. Die Abrechnung erfolgt über Ihr Hugging-Face-Konto.

## Hilfe

Fragen oder Probleme? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-hugging-face-inference-providers/issues).
