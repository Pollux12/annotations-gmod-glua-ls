---Adds a language item. Language placeholders preceded with "#" are replaced with full text in Garry's Mod once registered with this function.
---@realm client
---@realm menu
---@source https://wiki.facepunch.com/gmod/language.Add
---@[call_arg("gmod.localization", "define")]
---@param placeholder string The key for this phrase, without the preceding "#".
---@[call_arg("gmod.localization", "value")]
---@param fulltext string The phrase that should be displayed whenever this key is used.
function language.Add(placeholder, fulltext) end
