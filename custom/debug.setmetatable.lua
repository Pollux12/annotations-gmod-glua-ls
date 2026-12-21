---Sets the object's metatable. Unlike [Global.setmetatable](https://wiki.facepunch.com/gmod/Global.setmetatable), this function works regardless of whether the first object passed is a valid table or not; this function even works on primitive datatypes such as numbers, functions, and even nil.
---@realm shared
---@realm menu
---@source https://wiki.facepunch.com/gmod/debug.setmetatable
---@param object any Object to set the metatable for.
---@param metatable std.metatable|table|nil The metatable to set for the object.
--- If this argument is nil, then the object's metatable is removed.
---@return boolean # true if the object's metatable was set successfully.
function debug.setmetatable(object, metatable) end
