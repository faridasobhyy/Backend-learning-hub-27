import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { title } from 'process';

export interface coursesInterface{
  id:number
   title: string;
  description: string;
  instructor: string;
  category: string;
  duration: number;
}

@Injectable()
export class CoursesService {
  private courses:coursesInterface[]=[
    {
      id:1,
      title: 'Introduction to Programming',
      description: 'Learn the basics of programming with Python',
      instructor: 'John Doe',
      category: 'Computer Science',
      duration: 10
    }
  ];

  create({  title,
  description,
  instructor,
  category,
  duration}: CreateCourseDto) {
    
    const course:coursesInterface={
      id:this.courses.length + 1,
      title,
  description,
  instructor,
  category,
  duration
  }
this.courses.push(course)
return ({message:"course created",course})
  }




  
  getById(id:string) {
const course=this.courses.find(c=>c.id===parseInt(id))
  
if(!course){
  throw new NotFoundException("product not found")
}

return course

  }






  updateCourse(id: string, updateCourseDto: UpdateCourseDto) {

const course=this.courses.find(c=>c.id===parseInt(id))
 
if(!course){
  throw new NotFoundException("course not found")
}

if(updateCourseDto.title)course.title=updateCourseDto.title
if(updateCourseDto.description)course.description=updateCourseDto.description
if(updateCourseDto.instructor)course.instructor=updateCourseDto.instructor
if(updateCourseDto.category)course.category=updateCourseDto.category
if(updateCourseDto.duration)course.duration=updateCourseDto.duration

return course



  }


  searchByTitle(title:string){
    const results=this.courses.filter(c=>c.title.toLowerCase().includes(title.toLowerCase()))

return results
  }


}
