package tree_sitter_pharo_smalltalk_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_pharo_smalltalk "github.com/exercism/tree-sitter-pharo-smalltalk/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_pharo_smalltalk.Language())
	if language == nil {
		t.Errorf("Error loading Pharo Smalltalk grammar")
	}
}
