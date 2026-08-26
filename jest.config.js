const nextJest=require("next/jest");
const createJestConfig=nextJest({dir:"./"});
module.exports=createJestConfig({
  testEnvironment:"jsdom",
  setupFilesAfterEnv:["<rootDir>/jest.setup.js"],
  moduleNameMapper:{"^@/(.*)$":"<rootDir>/$1"},
  collectCoverage:true,
  collectCoverageFrom:[
    "lib/patterns/**/*.js",
    "services/**/*.js",
    "app/api/**/*.js",
    "components/BrandLogo.js",
    "components/StatusBadge.js",
    "!**/node_modules/**"
  ],
  coverageDirectory:"coverage",
  coverageReporters:["text","text-summary","lcov"],
  coverageThreshold:{global:{lines:50,branches:50,functions:50,statements:50}},
  clearMocks:true
});
