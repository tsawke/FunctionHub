[Original guide](README.md)

# FunctionHub

FunctionHub is a WeChat mini program that includes a lookup for historical dormitory ratings.

## Getting started

Open [miniprogram](miniprogram/) in WeChat Developer Tools and inspect the [rating lookup page](miniprogram/pages/queryDormitoryLevel/). Review the matching [cloudfunctions](cloudfunctions/) in a test environment. Supply your own application settings and synthetic records.

## Local configuration

Copy `project.config.example.json` to `project.config.json` and set your test application ID. Copy `miniprogram/envList.example.js` to `miniprogram/envList.js` and set your test environment ID. The dormitory lookup uses the first entry in that list. Copy `miniprogram/appEnv.example.js` to `miniprogram/appEnv.js` for the default application environment. Both settings may use the same environment.
