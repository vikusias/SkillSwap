/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        useESM: false,
        diagnostics: false,
        tsconfig: {
          jsx: "react-jsx",
          module: "CommonJS",
          moduleResolution: "node",
          esModuleInterop: true,
          paths: {
            "@/*": ["src/*"],
            "@app/*": ["src/app/*"],
            "@pages/*": ["src/pages/*"],
            "@widgets/*": ["src/widgets/*"],
            "@features/*": ["src/features/*"],
            "@entities/*": ["src/entities/*"],
            "@shared/*": ["src/shared/*"],
          },
        },
      },
    ],
  },
  moduleNameMapper: {
    "\\.module\\.css$": "identity-obj-proxy",
    "^(.+)\\.svg\\?react$": "<rootDir>/src/__mocks__/svgMock.tsx",
    "^(.+)\\.(svg|png)$": "<rootDir>/src/__mocks__/fileMock.ts",
    "^@shared/ui/Icon$": "<rootDir>/src/__mocks__/iconMock.tsx",
    "^@shared/(.*)$": "<rootDir>/src/shared/$1",
    "^@/(.*)$": "<rootDir>/src/$1",
    "^@app/(.*)$": "<rootDir>/src/app/$1",
    "^@pages/(.*)$": "<rootDir>/src/pages/$1",
    "^@widgets/(.*)$": "<rootDir>/src/widgets/$1",
    "^@features/(.*)$": "<rootDir>/src/features/$1",
    "^@entities/(.*)$": "<rootDir>/src/entities/$1",
  },
  transformIgnorePatterns: ["/node_modules/(?!(clsx)/)"],
  testMatch: ["**/*.test.{ts,tsx}"],
};
