---Stops and removes a timer created by [timer.Create](https://wiki.facepunch.com/gmod/timer.Create).
--- **WARNING**: The timers are removed in the next frame! Keep this in mind when storing identifiers in variables.
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/timer.Remove
---@[call_arg("gmod.timer", "reference")]
---@param identifier string Identifier of the timer to remove.
function timer.Remove(identifier) end
