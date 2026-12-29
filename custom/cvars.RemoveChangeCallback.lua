---Removes a callback for a convar using the the callback's identifier. The identifier should be the third argument specified for [cvars.AddChangeCallback](https://wiki.facepunch.com/gmod/cvars.AddChangeCallback).
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/cvars.RemoveChangeCallback
---@[call_arg("gmod.convar", "reference")]
---@param name string The name of the convar to remove the callback from.
---@param indentifier string The callback's identifier.
function cvars.RemoveChangeCallback(name, indentifier) end
