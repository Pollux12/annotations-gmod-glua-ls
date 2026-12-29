---Restarts the given timer.
---
--- **WARNING**: Timers won't advance while the client is timing out from the server.
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/timer.Start
---@[call_arg("gmod.timer", "reference")]
---@param identifier any Identifier of the timer.
function timer.Start(identifier) end
