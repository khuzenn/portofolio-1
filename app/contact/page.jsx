"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa';

const info = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    description: "(+62) 852-9842-1674",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "khuzen.ard@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: "Indonesia, Jakarta Selatan",
  },
];

import { motion } from 'framer-motion';
import axios from 'axios';

const Contact = () => {

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSelectChange = (value) => {
    setFormData({
      ...formData,
      service: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/send-email', formData);
      if (response.status === 200) {
        alert('Email sent successfully');
      }
    } catch (error) {
      alert('Failed to send email');
      console.error(error);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: "easeIn" } }}
      className='py-6'
    >
      <div className='container mx-auto'>
        <div className='flex flex-col xl:flex-row gap-[30px]'>
          {/* Form */}
          <div className='xl:w-[54%] order-2 xl:order-none'>
            <form onSubmit={handleSubmit} className='flex flex-col gap-6 p-10 bg-[#27272C] rounded-xl'>
              <h3 className='text-4xl text-accent'>Let's Work Together</h3>
              <p className='text-white/60'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, alias.
              </p>
              {/* Input */}
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <Input
                  type='text'
                  name='firstname'
                  placeholder='Firstname...'
                  value= {formData.firstname}
                  onChange= {handleChange}
                />
                <Input
                  type='text'
                  name='lastname'
                  placeholder='Lastname...'
                  value= {formData.lastname}
                  onChange= {handleChange}
                />
                <Input
                  type='email'
                  name='email'
                  placeholder='Email Address...'
                  value= {formData.email}
                  onChange= {handleChange}
                />
                <Input
                  type='text'
                  name='phone'
                  placeholder='Phone Number...'
                  value= {formData.phone}
                  onChange= {handleChange}
                />
              </div>
              {/* Select */}
              <Select onValueChange={handleSelectChange}>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select a Service' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Select a Service</SelectLabel>
                    <SelectItem value='Web Development'>Web Development</SelectItem>
                    <SelectItem value='UI/UX Design'>UI/UX Design</SelectItem>
                    <SelectItem value='Logo Design'>Logo Design</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {/* Textarea */}
              <Textarea
                className='h-[200px]'
                name='message'
                placeholder='Type your message here.'
                value= {formData.message}
                onChange= {handleChange}
              />
              {/* button */}
              <Button type='submit' size='md' className='max-w-40'>
                Send Message
              </Button>
            </form>
          </div>
          {/* Info */}
          <div className='flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0'>
            <ul className='flex flex-col gap-10'>
              {info.map((item, index) => {
                return (
                  <li
                    key={index}
                    className='flex items-center gap-6'
                  >
                    <div className='w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272C] text-accent rounded-md flex items-center justify-center'>
                      <div className='text-[28px]'>{item.icon}</div>
                    </div>
                    <div className='flex-1'>
                      <p className='text-white/60'>{item.title}</p>
                      <h3 className='text-xl'>{item.description}</h3>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;