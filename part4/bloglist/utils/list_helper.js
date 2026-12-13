const dummy = (blogs) => 1;

const totalLikes = (blogs) => {
    const reducer = (sum,item) => {
        return sum + item.likes;
    }

    return blogs.reduce(reducer,0)
}

const favoriteBlog = (blogs) => {
    const reducer = (blogWithMaxLikes,blog) => {
        return blogWithMaxLikes.likes > blog.likes? blogWithMaxLikes: blog;
    }
    return blogs.reduce(reducer,blogs[0]);
}

const mostBlogs = (blogs) => {
    
}

module.exports = {
    dummy,
    totalLikes,
    favoriteBlog
}