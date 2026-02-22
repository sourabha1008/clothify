const multer = require("multer");
const express = require('express')

const fs = require("fs");
const path = require('path')
const cors = require('cors')
const db = require('./db')
const jwt = require('jsonwebtoken')
let app = express();
app.use(cors())
app.use(express.json())

app.use("/productimg", express.static(path.join(__dirname, "productimg")));
let secretkey = 'sourabhaaaa'
app.post('/Registraion', (req, res) => {
  let { name, email, password, gender, city } = req.body;
  let sql = `insert into Registraion(name,email,password,gender,city) values(?,?,?,?,?)`
  db.query(sql, [name, email, password, gender, city], (error, result) => {
    if (error) console.log(error)

  })
})
let tokengenrate = (id, role) => jwt.sign({ id, role }, secretkey, { expiresIn: '1h' })
app.post('/signIn', (req, res) => {
  let { signemail, signpassword } = req.body;
  console.log('eeeeee', signemail, signpassword)

  let sql = `SELECT * FROM Registraion WHERE email = ? AND password = ?`
  db.query(sql, [signemail, signpassword], (error, result) => {
    if (result.length > 0) {
      console.log("yes")
      let data = result[0];
      let token = tokengenrate(data.userid, data.role)
      return res.status(200).json({ token, message: '✅Signup successful' })

    }
    else {
      return res.status(401).json({ message: '  ❌MAY PASSWORD OR EMAIL INVALID' })

    }


  })
})

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, "productimg");

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const stringval = "ec_image";
    const extension = path.extname(file.originalname);
    const datetime = Date.now();
    const randomNum = Math.floor(Math.random() * 1000000);


    const uniqueName = `${stringval}_${datetime}_${randomNum}${extension}`;

    cb(null, uniqueName);
  },
});
const productimg = multer({ storage: storage })
app.post('/AddToCart', productimg.array("images"), (req, res) => {
  let images = req.files.map((img) => img.filename)
  let { category, name, brand, price, description } = req.body;
  let sql = `insert into imgcontent (category,name,brand,price,description) values(?,?,?,?,?)`
  db.query(sql, [category, name, brand, price, description], (error, result) => {
    if (error) console.log(error)
    const pid = result.insertId;
    let sql2 = `insert into imgfile(pid,imgname) values(?,?)`
    images.map((e) => {
      db.query(sql2, [pid, e], (error) => {
        console.log(error)
      })
    })
  })
})
app.get('/Ads', (req, res) => {
  let sql = `SELECT p.*,imgfile.imgname
FROM imgfile
INNER JOIN imgcontent as p
  ON p.productid = imgfile.pid
WHERE p.category = 'Ads'`

  db.query(sql, (error, result) => {
    if (error) {
      console.log(error);
      res.status(500).json({ error: "Database query failed" });
    } else {

      res.json(result);
    }
  });
});
app.get('/Tshart', (req, res) => {
  let sql = `SELECT p.*,imgfile.imgname
FROM imgfile
INNER JOIN imgcontent as p
  ON p.productid = imgfile.pid
WHERE p.category = 'Tshart'`

  db.query(sql, (error, result) => {
    if (error) {
      console.log(error);
      res.status(500).json({ error: "Database query failed" });
    } else {

      res.json(result); 
    }
  });
});
app.get('/treadTshart', (req, res) => {
  let sql = `SELECT p.*,imgfile.imgname
FROM imgfile
INNER JOIN imgcontent as p
  ON p.productid = imgfile.pid
WHERE p.category = 'treadTshart'`

  db.query(sql, (error, result) => {
    if (error) {
      console.log(error);
      res.status(500).json({ error: "Database query failed" });
    } else {

      res.json(result); 
    }
  });
});
app.get('/pants', (req, res) => {
  let sql = `SELECT p.*,imgfile.imgname
FROM imgfile
INNER JOIN imgcontent as p
  ON p.productid = imgfile.pid
WHERE p.category = 'pants'`

  db.query(sql, (error, result) => {
    if (error) {
      console.log(error);
      res.status(500).json({ error: "Database query failed" });
    } else {

      res.json(result); 
    }
  });
});
app.get('/Treadpants', (req, res) => {
  let sql = `SELECT p.*,imgfile.imgname
FROM imgfile
INNER JOIN imgcontent as p
  ON p.productid = imgfile.pid
WHERE p.category = 'Treadpants'`

  db.query(sql, (error, result) => {
    if (error) {
      console.log(error);
      res.status(500).json({ error: "Database query failed" });
    } else {

      res.json(result); 
    }
  });
});
app.get('/baggypants', (req, res) => {
  let sql = `SELECT p.*,imgfile.imgname
FROM imgfile
INNER JOIN imgcontent as p
  ON p.productid = imgfile.pid
WHERE p.category = 'baggypants'`

  db.query(sql, (error, result) => {
    if (error) {
      console.log(error);
      res.status(500).json({ error: "Database query failed" });
    } else {

      res.json(result); 
    }
  });
});
app.post('/contect', Tokenvarify, (req, res) => {
  let { name, email, info } = req.body;
  let userid = req.user.id;
  let sql = `insert into contect(userid,name,email,info) values(?,?,?,?)`
  db.query(sql, [userid, name, email, info], (error, result) => {
    if (error) console.log(error)

  })
})
function Tokenvarify(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "token not there" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const user = jwt.verify(token, secretkey);
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid token" });
  }
}


app.post('/Addresss', Tokenvarify, (req, res) => {
  let userid = req.user.id;
  let { Address, DeliveryPoint, PhoneNo } = req.body;
  console.log("jjjjj", userid)
  let sql = `insert into addressdata(userid,Address,DeliveryPoint,PhoneNo) values(?,?,?,?)`
  db.query(sql, [userid, Address, DeliveryPoint, PhoneNo], (error, result) => {
    if (error) console.log(error)
    else console.log(result)
  })
})
app.post('/placeorder', Tokenvarify, (req, res) => {
  let userid = req.user.id;

  const { pricing, payment, cartdata, address } = req.body;

  const { discount, subtotal, tax, total } = pricing;
  let { Address, DeliveryPoint, PhoneNo } = address;


  let sqlOrder = `
    INSERT INTO placeorder(userid, payment, discount, subtotal, tax, total) 
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sqlOrder,
    [userid, payment, discount, subtotal, tax, total],
    (error, result) => {
      if (error) {
        console.log(error);
        return res.status(500).json({ message: "Order insert failed" });
      }
      let userid = req.user.id;
      let orderId = result.insertId; 
      console.log("ORDER CREATED:", orderId);

      let sqlItems = `
        INSERT INTO orderitem(userid,orderid,productid,name,price,qty)
        VALUES ?`;

      let values = cartdata.map((item) => [
        userid,
        orderId,
        item.productid,
        item.name,
        item.price,
        item.qty,
      ]);

      db.query(sqlItems, [values], (err2) => {
        if (err2) {
          console.log(err2);
          return res.status(500).json({ message: "Cart items failed" });
        }
        let sql = `insert into addressdata(userid,Address,DeliveryPoint,PhoneNo) values(?,?,?,?)`
        db.query(sql, [userid, Address, DeliveryPoint, PhoneNo], (error, result) => {
          if (error) console.log(error)
          else console.log(result)
        })


        console.log("ITEMS INSERTED");
        return res.status(200).json({ message: "Order placed successfully!" });
      });

    }
  );
});

app.listen(4000, (error) => {
  if (error) console.log(error)
  else console.log("...5000")
})