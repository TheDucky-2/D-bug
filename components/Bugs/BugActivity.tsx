'use client'

import React, { useState } from 'react'
import { Activity, MessageCircle, MessageCircleMore } from 'lucide-react'
import { AvatarFallback, Avatar, AvatarImage } from '../ui/avatar';
import { Bug } from '../Bugs/CreateBugForm';

type BugComment = {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  content: string;
  createdAt: string;
};




const bugComments: BugComment[] = [
  {
    id: "comment-1",
    author: {
      id: "user-1",
      name: "Alex Morgan",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    content:
      "I'm able to reproduce this issue consistently. It happens whenever I try to submit the form with an invalid email address.",
    createdAt: "2026-11-27T09:30:00Z",
  },
  {
    id: "comment-2",
    author: {
      id: "user-2",
      name: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=47",
    },
    content:
      "Thanks for reporting this! I think the validation logic is running after the API request. I'll investigate and see if we can fix it on the client side.",
    createdAt: "2026-11-27T10:15:00Z",
  },
  {
    id: "comment-3",
    author: {
      id: "user-3",
      name: "James Wilson",
      avatar: "https://i.pravatar.cc/150?img=68",
    },
    content:
      "Confirmed. The issue also occurs when the email field is left empty. I've added this to the reproduction steps.",
    createdAt: "2026-11-27T11:45:00Z",
  },
  {
    id: "comment-4",
    author: {
      id: "user-2",
      name: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=47",
    },
    content:
      "I've pushed a fix that validates the email before submitting the request. Could someone verify this on the staging environment?",
    createdAt: "2026-11-27T14:20:00Z",
  },
  {
    id: "comment-5",
    author: {
      id: "user-1",
      name: "Alex Morgan",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    content:
      "Tested on staging. The validation now works as expected, and the form no longer sends invalid requests. Looks good to me!",
    createdAt: "2026-11-27T15:10:00Z",
  },
];

const BugActivity = ({bugId, comments}) => {

    const [comment, setComment] = useState<string>("")

    const handleOnChange= (e) => {

        const {name, value} = e.target
        setComment(e.target.value)
    }

    console.log("Received bug id", bugId)
 console.log("Received comments", comments)
    const validateComment = (comment) => {

      if(typeof comment !== "string" || !comment.trim()){
        return false
      }

      return true
    }

    const handleSubmitComment =async (e) => {

      e.preventDefault()

      console.log("Comment submitted", comment)
      const validated = validateComment(comment) 

      if(!validated)return;

      const payload = {
        content: comment,

      }

     const response =  await fetch(`/bugs/${bugId}/comments/new`, {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      body: JSON.stringify(payload)

     })

     return response.json()
      
    }

    const commentTimeDiff = (commentDate: string) => {
        const now = new Date().getTime()
        console.log("Now",now)
        const commentTime = new Date(commentDate).getTime()
        console.log("Comment Date",commentTime)

        return Math.floor((now-commentTime)/(1000*60)/60)
    }

  return (
    
       <div className="w-full flex flex-col gap-(--space-2)">
        <h4 className="mb-2 items-center gap-2 flex text-md font-medium text-gray-800">
            <MessageCircleMore size={20}/>Comments ({comments.length}) 
        </h4>

        <div className='bug-activity-feed'>
            {comments?.map((comment) => (
                <div key={comment.id}
                className='comment-container'
                >
                    <Avatar size='lg'>
                        <AvatarImage src={comment.author.avatar?? null}/>
                        <AvatarFallback>
                        </AvatarFallback>
                    </Avatar>
                    <div className='flex flex-col'>
                    <div className='flex items-center gap-2'>
                        <h4 className='comment-author'>@
                            {comment.author.name}</h4>
                        <p className='comment-date'>{(commentTimeDiff(comment.createdAt))} hours ago</p>
                    </div>
                    
                    <h4 className='comment'>{comment.content}</h4>
                    </div>
                </div>
            ))}
        </div>
        
        <form className='relative mt-4'
        onSubmit={handleSubmitComment}
        >
          <textarea
          className='comment-box'
          placeholder='Write a comment'
          value={comment}
          onChange={handleOnChange}
          />
          
          <button 
          className='comment-btn'
          type='submit'
          >
              Comment
          </button>
        </form>
    
        </div>

  )
}

export default BugActivity