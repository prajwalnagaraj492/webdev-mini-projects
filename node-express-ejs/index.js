import express from "express"
import bodyParser from "body-parser"
import qrcode from "qrcode-generator"

function myqr(link){

}


const app = express();
app.use(express.static("./static"));
app.use(bodyParser.urlencoded({extended:true}))

app.get("/",(req,res)=>{
    res.render("./home.ejs"); //note that tis is relative to views folder (the default middlware, we can also explicitly use another ti set viewport as view folder)
})

app.post("/getQR",(req,res)=>{
    var url = req.body["qrlink"];

    var typeNumber = 4;
    var errorCorrectionLevel = 'L';
    var qr = qrcode(typeNumber, errorCorrectionLevel);
    qr.addData(url,"Byte");
    qr.make();
    var code = qr.createImgTag();

    res.render("./QRpage.ejs",{
        urld : url,
        tag : code,
    });
})


app.get("/about",(req,res)=>{
    res.render("about.ejs");
})


app.listen(3000,()=>{console.log("successfully launched the app")});