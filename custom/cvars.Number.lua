---Retrieves console variable as a number.
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/cvars.Number
---@[call_arg("gmod.convar", "reference")]
---@param cvar string Name of console variable.
---@param default? any The value to return if the console variable does not exist.
---@return number # Retrieved value or the second argument if the console variable does not exist. Will return 0 if the console variable exists and has a string value.
function cvars.Number(cvar, default) end
