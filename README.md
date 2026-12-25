# Scam Shield

A tool that estimates how risky a suspicious message looks and explains why. It gives a score from 0 to 100 and a level: Low, Medium or High.

**Status:** early prototype. The detector and test page work. The user interface is not built yet.

**This is an estimate, not a guarantee.** A Low score does not mean a message is safe.

## Background

Scam Shield began as a basic group project at a hackathon at Oberoi International School (JVLR). I later improved it on my own. After the original files were lost, I started rebuilding it with help from Claude, an AI assistant.

## How it works

`js/rules.js` lists warning signs, each with a pattern, points and a reason. `js/detector.js` adds the points of every matching rule, up to 100.

| Score | Level |
|---|---|
| 0 to 29 | Low |
| 30 to 59 | Medium |
| 60 to 100 | High |

## Run the tests

From the project folder:

    python3 -m http.server

Then open http://localhost:8000/tests/test.html

## Results so far

On the development set, 44 of 70 messages labelled as scams were flagged (Medium or High), with 0 false alarms out of 70 normal messages.

The rules were written while looking at this set, so performance on new messages will probably be worse. The separate test set has not been used to tune the rules.

## Limits

- English only.
- Labels have not all been checked by hand.
- The normal messages include few bank, OTP or delivery alerts, so false alarms may be underestimated.

## Data and credits

Rows in `data/` name their source in the `source` column.

- [Smishing-Dataset-IMC25](https://github.com/reportsmishing/Smishing-Dataset-IMC25), CC BY 4.0
- [India Spam SMS Classification](https://github.com/junioralive/india-spam-sms-classification) by junioralive, MIT
- 20 starter messages in `dev.csv`: AI-drafted, reviewed by Abhyudaya

Changes to the external data: a sample was selected and filtered, links, emails and long numbers were masked, and labels and types were mapped to this project's columns.

## Planned

Interface, feedback storage with consent (Supabase), then a machine learning model combined with the rules.
