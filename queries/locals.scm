; Scopes

(method_definition) @local.scope

(block) @local.scope

; Definitions

(parameter
  (identifier) @local.definition.parameter)

(block_parameter
  (identifier) @local.definition.parameter)

(temporary
  (identifier) @local.definition.var)

; References

(identifier) @local.reference
