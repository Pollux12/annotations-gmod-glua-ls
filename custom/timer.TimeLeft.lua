---Returns amount of time left (in seconds) before the timer executes its function.
---
--- **NOTE**: If the timer is paused, the amount will be negative.
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/timer.TimeLeft
---@[call_arg("gmod.timer", "reference")]
---@param identifier any Identifier of the timer.
---@return number # The amount of time left (in seconds).
function timer.TimeLeft(identifier) end
