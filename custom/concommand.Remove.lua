---Removes a console command.
---
--- [concommand.Add](https://wiki.facepunch.com/gmod/concommand.Add) will fail if the concommand was previously removed with this function in a different realm (creating a command on the client that was removed from the server and vice-versa).
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/concommand.Remove
---@[call_arg("gmod.concommand", "reference")]
---@param name string The name of the command to be removed.
function concommand.Remove(name) end
