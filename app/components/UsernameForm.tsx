"use client";

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import React from 'react'

const UsernameForm = () => {
    console.log("Rendering UsernameForm component")
    return (
    <div>
         {/* Start */}
          
           <div className="w-350px">
                 <div className="pb-10">
                  <Label htmlFor="name" className="pb-4">UserName</Label>
                  <Input 
                  id="name" 
                  placeholder="This will be your displayName"
                  onChange={(e) => console.log(e.target.value)}  
                  // We have added interactivity so this no needs to be a Client Component
                  />

                 </div>
                 <Button className="hover:bg-gray-800 hover:cursor-pointer">Deploy</Button>
           </div>
    </div>
  )
}

export default UsernameForm