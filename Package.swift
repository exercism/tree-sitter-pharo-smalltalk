// swift-tools-version:5.3

import Foundation
import PackageDescription

var sources = ["src/parser.c"]
if FileManager.default.fileExists(atPath: "src/scanner.c") {
    sources.append("src/scanner.c")
}

let package = Package(
    name: "TreeSitterPharoSmalltalk",
    products: [
        .library(name: "TreeSitterPharoSmalltalk", targets: ["TreeSitterPharoSmalltalk"]),
    ],
    dependencies: [
        .package(name: "SwiftTreeSitter", url: "https://github.com/tree-sitter/swift-tree-sitter", from: "0.9.0"),
    ],
    targets: [
        .target(
            name: "TreeSitterPharoSmalltalk",
            dependencies: [],
            path: ".",
            sources: sources,
            resources: [
                .copy("queries")
            ],
            publicHeadersPath: "bindings/swift",
            cSettings: [.headerSearchPath("src")]
        ),
        .testTarget(
            name: "TreeSitterPharoSmalltalkTests",
            dependencies: [
                "SwiftTreeSitter",
                "TreeSitterPharoSmalltalk",
            ],
            path: "bindings/swift/TreeSitterPharoSmalltalkTests"
        )
    ],
    cLanguageStandard: .c11
)
