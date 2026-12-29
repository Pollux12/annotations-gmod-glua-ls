---Retrieves console variable as a string.
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/cvars.String
---@[call_arg("gmod.convar", "reference")]
---@param cvar string Name of console variable.
---@param default? any The value to return if the console variable does not exist.
---@return string # Retrieved value.
function cvars.String(cvar, default) end
