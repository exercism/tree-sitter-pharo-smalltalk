import XCTest
import SwiftTreeSitter
import TreeSitterPharoSmalltalk

final class TreeSitterPharoSmalltalkTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_pharo_smalltalk())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Pharo Smalltalk grammar")
    }
}
