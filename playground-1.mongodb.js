use("school");

// db.test.deleteMany({});

// db.test.createIndex({
// 	bio: "text",
// });

// db.test.find(
// 	{},
// 	{
// 		_id: 0,
// 		name: 1,
// 		bio: 1,
// 	}
// );

// db.test.dropIndex("name_1_bio_1");

// db.test.createIndex({
// 	name: "text",
// 	bio: "text",
// });

// db.test.dropIndexes(["name_text_bio_text", "email_1_phone_1"]);

// db.test.find();

// db.test.createIndex({
// 	hobbies: 1,
// });

// db.test.find({}, { _id: 0, hobbies: 1 });

// db.test.find(
// 	{
// 		hobbies: "react",
// 	},
// 	{ _id: 0, hobbies: 1 }
// );

// db.test.createIndex({
// 	hobbies: 1,
// });

// db.test.createIndex({
// 	bio: "text",
// 	name: "text",
// });

// db.test.find(
// 	{
// 		$text: {
// 			$search: "computing",
// 		},
// 	},
// 	{
// 		_id: 0,
// 		name: 1,
// 		bio: 1,
// 		score: {
// 			$meta: "textScore",
// 		},
// 	}
// );

// db.test.getIndexes();

// db.test.createIndex(
// 	{
// 		name: "text",
// 		bio: "text",
// 	},
// 	{
// 		weights: {
// 			name: 10000,
// 			bio: 1,
// 		},
// 	}
// );

db.test.find(
	{
		$text: {
			$search: developer",
		},
	},
	{
		_id: 0,
		name: 1,
		bio: 1,
		score: {
			$meta: "textScore",
		},
	}
);
