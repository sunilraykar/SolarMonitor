export type ParameterGroup="Battery Configuration"|"Power Priority"|"Grid Configuration"|"AC Charger Schedule"|"AC Output Schedule"|"System (Date & Time)";
export interface DeviceParameter{id:string;name:string;group:ParameterGroup;readValue:string;unit?:string;writeTested:boolean;lastSubmittedValue?:string;apiValidation?:"accepted"|"rejected";deviceVerified:false}
export const parameters:DeviceParameter[]=[
{id:"bse_input_voltage_range",name:"Input voltage range",group:"Grid Configuration",readValue:"UPS",writeTested:false,deviceVerified:false},
{id:"bat_battery_type",name:"Battery type",group:"Battery Configuration",readValue:"User",writeTested:false,deviceVerified:false},
{id:"bat_max_charging_current",name:"Maximum charging current",group:"Battery Configuration",readValue:"10",unit:"A",writeTested:true,lastSubmittedValue:"020",apiValidation:"accepted",deviceVerified:false},
{id:"bat_ac_charging_current",name:"Maximum AC charging current",group:"Battery Configuration",readValue:"2",unit:"A",writeTested:true,lastSubmittedValue:"002",apiValidation:"accepted",deviceVerified:false},
{id:"bat_charging_source",name:"Charger source priority",group:"Battery Configuration",readValue:"Only solar",writeTested:true,lastSubmittedValue:"2",apiValidation:"accepted",deviceVerified:false},
{id:"bat_battery_charging_voltage",name:"Battery recharge voltage",group:"Battery Configuration",readValue:"45.0",unit:"V",writeTested:true,lastSubmittedValue:"460",apiValidation:"accepted",deviceVerified:false},
{id:"bat_battery_dischargevoltage",name:"Back To Discharge Voltage",group:"Battery Configuration",readValue:"48.0",unit:"V",writeTested:true,lastSubmittedValue:"480",apiValidation:"accepted",deviceVerified:false},
{id:"bat_battery_cut_off_voltage",name:"Battery cut-off voltage",group:"Battery Configuration",readValue:"—",unit:"V",writeTested:true,lastSubmittedValue:"40.8",apiValidation:"accepted",deviceVerified:false},
{id:"bat_charging_bulk_voltage",name:"Charging bulk voltage",group:"Battery Configuration",readValue:"—",unit:"V",writeTested:true,lastSubmittedValue:"58.4",apiValidation:"accepted",deviceVerified:false},
{id:"bat_charging_float_voltage",name:"Charging float voltage",group:"Battery Configuration",readValue:"—",unit:"V",writeTested:true,lastSubmittedValue:"54.0",apiValidation:"accepted",deviceVerified:false},
{id:"bse_output_source_priority",name:"Output source priority",group:"Power Priority",readValue:"Solar-Battery-Utility",writeTested:false,deviceVerified:false},
{id:"cts_power_priority",name:"Solar power priority",group:"Power Priority",readValue:"Battery-Load-Utility",writeTested:true,lastSubmittedValue:"0",apiValidation:"accepted",deviceVerified:false},
{id:"std_power_for_grid_frequency_ctrl_i",name:"Solar/battery energy feed to grid",group:"Grid Configuration",readValue:"Enable",writeTested:false,deviceVerified:false},
{id:"cts_regulations_state",name:"Grid regulations state",group:"Grid Configuration",readValue:"Gemany",writeTested:false,deviceVerified:false},
{id:"cts_start_time_for_enable_ac_charger_working",name:"AC charger start time",group:"AC Charger Schedule",readValue:"00:00",writeTested:true,lastSubmittedValue:"00:00",apiValidation:"accepted",deviceVerified:false},
{id:"cts_endin_time_for_enable_ac_charger_working",name:"AC charger end time",group:"AC Charger Schedule",readValue:"00:00",writeTested:true,lastSubmittedValue:"00:00",apiValidation:"accepted",deviceVerified:false},
{id:"cts_scheduled_time_for_ac_output_on",name:"AC output ON time",group:"AC Output Schedule",readValue:"00:00",writeTested:true,lastSubmittedValue:"00:00",apiValidation:"accepted",deviceVerified:false},
{id:"cts_scheduled_time_for_ac_output_off",name:"AC output OFF time",group:"AC Output Schedule",readValue:"00:00",writeTested:false,deviceVerified:false},
{id:"cts_set_date_time",name:"Inverter date/time",group:"System (Date & Time)",readValue:"2026-12-15 09:58:04",writeTested:false,deviceVerified:false}
];
export const groups:{name:ParameterGroup;description:string}[]=[
{name:"Battery Configuration",description:"Battery profile, charging limits and voltage thresholds."},
{name:"Power Priority",description:"Energy source and load priority configuration."},
{name:"Grid Configuration",description:"Grid feed and regional grid compliance settings."},
{name:"AC Charger Schedule",description:"Scheduled window for AC battery charging."},
{name:"AC Output Schedule",description:"Scheduled AC supply to the load."},
{name:"System (Date & Time)",description:"Inverter clock and system settings."}
];