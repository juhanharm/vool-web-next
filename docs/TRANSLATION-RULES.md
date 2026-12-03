# Translation rules

House rules that every translation of the site must follow. Add a rule here when the team corrects a translation, so the same mistake is not made again.

## Estonian (et)

- **Company name:** VOOL declines like the word "vool": VOOLu, VOOLuga, VOOLust, VOOLul. Never "VOOLi". This matches app.vool.com. `scripts/i18n/build.py` enforces it on every build.
- **Product names** stay in English and are not declined inside the name: VOOL Charger, VOOL LMC Pro, VOOL LMC S, VOOL App, VOOL Portal.

## All languages

- Product names, "OCPP", "Modbus", "ISO 15118" and "Plug & Charge" are not translated.
- Mode names and button labels must match the wording in the VOOL App for that language.
- Use the decimal separator and date order of the language.
