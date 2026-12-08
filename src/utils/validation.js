const validator = require('validator');


const validateSignupData = (req) => {
    const { firstName, lastName, email, password} = req.body;

    if (!firstName || !lastName || !email || !password) {
      throw new Error('Missing required fields');
    }

    else if (!validator.isEmail(email)) {
        throw new Error('Invalid email format');
    }

    else if (!validator.isStrongPassword(password)) { 
        throw new Error('Password is not strong enough');   
    }
    

    else if (!validator.isAlpha(firstName) || !validator.isAlpha(lastName)) {
        throw new Error('First name and last name must contain only letters');
    }

    else if (!validator.isLength(firstName, { min: 2 }) || !validator.isLength(lastName, { min: 2 })) {
        throw new Error('First name and last name must be at least 2 characters long');
    }

    else if (!validator.isLength(firstName, { max: 30 }) || !validator.isLength(lastName, { max: 30 })) {
        throw new Error('First name and last name must be at most 30 characters long');
    }

};

const validateEditProfileData = (req) => {
    const ALLOWED_FIELDS = ['firstName', 'lastName', 'age', 'gender', 'photoUrl', 'about','skills'];
 const isEditAllowed =  Object.keys(req.body).every(field => ALLOWED_FIELDS.includes(field));

 return isEditAllowed ? true : (() => { throw new Error('Invalid fields in request body') })();
};

module.exports = {
    validateSignupData,
    validateEditProfileData
};
