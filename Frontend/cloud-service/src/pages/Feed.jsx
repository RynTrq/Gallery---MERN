import { useEffect } from "react"
import { useState } from "react"
import axios from "axios"

const Feed = () => {
    const [posts, setPosts] = useState([
        {
            _id:"1",
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSovO9cfmTfYeP6V3ASf07O3U_Q7Omg0m_QYg&s",
            caption:"Kamado Tanjiro"
        },
        {
            _id:"2",
            image:"https://i.pinimg.com/236x/98/58/74/9858745cd157f2797065e639c5b3bf23.jpg",
            caption:"Gojo Sataro"
        }
    ])

    useEffect(()=>{
        axios.get("http://localhost:3003/create-post").then((res)=>{
            setPosts(res.data.posts)
        })
    }, []);

  return (
    <section className="feed-section">
        {
        posts.length > 0 ? (
            posts.map((post) => (
                <div key={post._id} className="post-card">
                    <img src={post.image} alt={post.caption} />
                    <p>{post.caption}</p>
                </div>
            ))
        ) : (
            <h1>No posts available.</h1>
        )}
    </section>
  )
}

export default Feed
