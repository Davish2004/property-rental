const  mongoose = require('mongoose');

const bookschema = new mongoose.Schema({
    book_id:{type: String,unique:true,required:true},
    book_name:{type: String,unique:true,required:true},
    book_author:{type: mongoose.Schema.Types.ObjectId,unique:true,required:true},
    book_genre:{type: String,unique:true,required:true},
    book_edition:{type: String},
    book_isbn_no:{type: String,unique:true,required:true},
    book_description:{type: String},
    book_price:{type: Number},
    book_publish_date:{type: String,required:true},
    book_stocks:{type: String,unique:true,required:true},
    book_language:{type: String,unique:true,required:true},
    book_avail_language:{type:[String],unique:true,required:true},


    
})

module.exports = mongoose.model('books',bookschema)