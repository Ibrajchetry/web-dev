# authentication and authorization

 user  ko profile dene se pahle ye check karna hota hai ki  user kaun  -- authentication

authorized to perform some task which are only allowed to be executed by the admin --authorization


server har baar bhool jata hai ki aap kaun ho ab kyuki server bhool jaata hai aap kaun ho to har baar wo har kaam ke liya aapse puchhega app kaun ho


# Cookies and session


# cookie
A cookie is small data stored in the user’s browser by a website.

👉 Simple words:

Cookie = browser ke paas data rakhna

 # Example:

When you log in to a website:

Website stores a user ID or token in a cookie

Next time you open the site → browser sends that cookie back

Website recognizes you 😎

# session

A session is user data stored on the server, not in the browser.

 # 👉 Simple words:

Session = server ke paas data rakhna

Browser only keeps a session ID, not actual data.

How it works:

User logs in

# Server creates a session:

req.session.username = "Ibraj";


- Server sends session ID to browser (via cookie)

- Browser sends session ID on every request

- Server checks data using that ID

app.get("/",(req,res) =>{
//   res.cookie("name","harsh");
//   res.send("done");
// })
