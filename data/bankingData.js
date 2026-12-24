
const bankingData = {
  invalidUser: {
    username: 'invalid_demo_user',
    password: 'wrong_password'
  },
  validUser: {
    username: 'arun',
    password: 'C1gn@123'
  },

  api: { 
    postId: 1,
    newPost: {
      title: 'Playwright Banking Test',
      body: 'Testing mock API integration',
      userId: 1
    },

      updatePost: {
      title: 'Updated Banking Account Details',
      body: 'Testing PUT API using Playwright',
      userId: 1
    },
    deletePost: {
      postId: 1
    }
  }

  
};

module.exports = { bankingData };
