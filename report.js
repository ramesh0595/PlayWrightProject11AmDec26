const reporter=require("cucumber-html-reporter")

const options={
    theme:'bootstrap',
    jsonFile:'reports/cucumber_report.json',
    output:'reports/custom_report.html',
    reportSuiteAsScenarios:true,
    launchReport:true,
    metadata:{
        "Tester":"Ramesh",
        "Envirnment":"QA Environment",
        "Browser":"Chrome",
        "PlatForm":"Windows 11",
        "Executed":"Local"
    }
}

reporter.generate(options)