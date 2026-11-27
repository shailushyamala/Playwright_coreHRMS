const { format } = require("node:path");

module.exports = {
    default: {
        paths: ["features1/**/*.feature"],
        requireModule: ["tsx/cjs"],
        require: ["step-definitions/**/*.ts"],
        format:["progress","html:reports/cucumber-report.html"]
      
        
    }
};