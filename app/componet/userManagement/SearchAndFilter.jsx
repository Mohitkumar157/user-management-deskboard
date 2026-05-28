"use client"
import React from 'react'
import SearchBar from '../SearchBar'
import { Funnel } from 'lucide-react';


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function SelectedByAge() {
  return (
    <Select>
      <SelectTrigger>
        <Funnel className='w-5 h-5 text-[#8B9295]'/>
        <SelectValue placeholder="All Status"></SelectValue>
      </SelectTrigger>

      <SelectContent >
        <SelectItem value="male">Male</SelectItem>
        <SelectItem value="female">Female</SelectItem>
        <SelectItem value="13-17">13-17 years</SelectItem>
        <SelectItem value="18-35">18-35 years</SelectItem>
        <SelectItem value="36-59">36-59 years</SelectItem>
        <SelectItem value="60+">60+ years</SelectItem>
      </SelectContent>
    </Select>
  )
}
export function SelectedByActive() {
  return (
    <Select>
      <SelectTrigger>
         <Funnel className='w-5 h-5 text-[#8B9295]'/>
        <SelectValue placeholder="All Status" />
      </SelectTrigger>

      <SelectContent >
        <SelectItem value="male">Active</SelectItem>
        <SelectItem value="female">Inactive</SelectItem>

      </SelectContent>
    </Select>
  )
}

function SearchAndFilter() {
  return (
    <div className='flex gap-6'>
      <SearchBar className="border border-[#F0F1F2] w-full max-w-[70%]" placeholder={"Search by patient, doctor, or specialty..."}/>
      <div className='flex items-center gap-4'>
        <SelectedByAge />
        <SelectedByActive />
      </div>
    </div>
  )
}

export default SearchAndFilter
