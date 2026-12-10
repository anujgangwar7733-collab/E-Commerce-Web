const User = require("../models/user");

const generateToken = async (id) => {
    return jwt.sign({id} , process.env.JWT_SECRET , )
};

// Register a new user
const registerUser = async (req , res)=>{
    const{name ,email ,password} = req.body ;


    try{
        const existingUser = await user.findone({email});
        if(existingUser) {
            return res.status(400).json({message : 'user already exists'})
        }

        const salt = await bcrypt.gensalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);


        //TODOS: Hash the password before saving to the database
        //TODOS: Implement JWT token genration for authentication
        //TODOS: otp sending and verification for email confirmation
        //TODOS :Welcome Mail

        const user = User.create({ name, email, password: hashedPassword });

        if(user) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();

            const message = `
                        Welcome to ShopNest, ${name}! Thank you for registering with us. We are excited to ha
                         Your OTP for ShopNest registration is: ${otp}`;

            await sendEmail(email, 'Welcome to ShopNest - Your OTP for Registration', message);

            res.status(201).json({message: 'User registered Successfully'})
        }
    }     catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
