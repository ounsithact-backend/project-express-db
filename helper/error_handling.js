const errorGlobal = (err, req, res, next) => {

    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message;

    // ១. សម្រាំងកំហុស Validation (ឧទាហរណ៍៖ Email ខុសទម្រង់)
    if (err.name === "ValidationError") {
        statusCode = 400; 
       
        message = Object.values(err.errors).map(val => val.message).join(", ");
    }

    // ២. សម្រាំងកំហុស ID ខុសទម្រង់ (CastError)
    if (err.name === "CastError") {
        statusCode = 400;
        message = "លេខសម្គាល់ (ID) មិនត្រឹមត្រូវតាមទម្រង់បច្ចេកទេសឡើយ!";
    }

    // ៣. សម្រាំងកំហុសទិន្នន័យជាន់គ្នា (Duplicate Key - ដូចជា Email ជាន់គ្នា)
    if (err.code === 11000) {
        statusCode = 400;
        message = "ទិន្នន័យនេះមានក្នុងប្រព័ន្ធរួចហើយ!";
    }

    // បញ្ជូនលទ្ធផលទៅកាន់ Client
    res.status(statusCode).json({
        success: false,
        message: message, 
        
        stack: process.env.NODE_ENV === "production" ? null : err.stack,
    });
};

module.exports = errorGlobal;