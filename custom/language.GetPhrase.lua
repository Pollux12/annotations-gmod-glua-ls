---Retrieves the translated version of inputted string. Useful for joining multiple translated strings into one.
---@realm client
---@realm menu
---@source https://wiki.facepunch.com/gmod/language.GetPhrase
---@[call_arg("gmod.localization", "reference")]
---@param phrase string The phrase to translate.
---
--- If it starts with a `#` symbol, this function automatically skips it, but it is not necessary to include it.
---@return string # The translated phrase, or the input string if no translation was found. There is a limit of 4000 bytes for the returned string.
function language.GetPhrase(phrase) end
