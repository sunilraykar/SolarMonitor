# DessMonitor Solar

Initial React + TypeScript + Vite application for solar inverter monitoring and configuration.

## Planned modules
- Dashboard grouped into Battery, Grid, PV and AC Output.
- Device Settings for the discovered configuration parameters, initially using text inputs.
- Command History and device management.

## API integration
The frontend will call a Firebase Cloud Functions backend. DessMonitor credentials and signing material must remain server-side. Write commands require parameter-specific encoding and read-back verification; `err: 0` with `status: -1` is not device-confirmed success.

## Development
Run `npm install` and `npm run dev` after the scaffold is added.
