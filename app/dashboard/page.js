"use client";
import React from 'react'
import { useSession, signIn, signOut } from 'next-auth/react';
import { redirect } from 'next/dist/server/api-utils';

const DashboardPage = () => {
    const {data : session, status} = useSession();
    if(status === "loading")
        return <p className='font-bold text-4xl'>Loading...</p>
    
    if(status === "unauthenticated")
        redirect("/login")

  return (
    <div className='font-bold text-4xl'>
      Welcome to your page, {session.user.name}
    </div>
  )
}

export default DashboardPage
