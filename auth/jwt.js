var { expressjwt: expressjwt} = require("express-jwt");

function jwt(){
    const secret=process.env.PASS
   return expressjwt({
        secret: secret,
        algorithms: ["HS256"],
        isRevoked:isRevoked
    }).unless({
        path:[
           "/api/user/login",
        "/api/user/register",
        "/api/user/register/slot",
        { url: "/api/products", methods: ["GET"] } 
        ]
    })
}
module.exports= jwt


async function isRevoked(req, token) {
    console.log("==================================")
    console.log("Payload:", token.payload,"====================="); 
    console.log("==================================")
    
    if (token.payload && token.payload.role === "admin") {
        return false; // مسموح
    }
    return true; // ممنوع
}