import fs from "fs"

export function employeeCreate(name, email, password){
    try{
        let employeeOb = {
            id:Date.now(),
            name,
            email,
            password
        }
        let employees = [];
        if(fs.existsSync("Employee.json")){
            let data = fs.readFileSync("Employee.json","utf-8")
            if(!data){
                return null;
            }
            employees = data;

        }

        employees.push(employeeOb)
        fs.writeFileSync("Employee.json",JSON.stringify(employees,null,2))
        return true
    }catch(err){
        console.log("model/employee.model/employeeCreate: ",err)
        return null
    }
}

export function employeeExist(email){
    if(!fs.existsSync("Employee.json")){
        return null;
    }

    let data = JSON.parse(fs.readFileSync("Employee.json","utf-8"))
    let employee = data.find((value) => value.email === email)
    if(employee){
        return true
    }
    return null
}