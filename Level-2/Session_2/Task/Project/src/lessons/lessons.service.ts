import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';
import { CoursesService } from '../courses/courses.service.js';

export interface lessonsInterface{
  id: number
title: string
content: string
order: number
courseId: number
}
@Injectable()
export class LessonsService {
private lessons:lessonsInterface[]=[]
 constructor(private readonly coursesService: CoursesService) {}

  addLesson(courseId:string,{title,
content,
order}: CreateLessonDto) {
 
   this.coursesService.getById(courseId); 

    const lesson:lessonsInterface={
      id:this.lessons.length + 1,
      title,
 content,
order,
courseId:parseInt(courseId)
  }

this.lessons.push(lesson)
return ({message:"lesson added",lesson})
}



  getLessons(courseId:string) {
   this.coursesService.getById(courseId); 

const courseLessons=this.lessons.filter(c=>c.courseId===parseInt(courseId)).sort((a, b) => a.order - b.order);
return courseLessons

  }

 
  deleteLesson(id: string) {
const idx=this.lessons.findIndex(l=>l.id===parseInt(id))

if(idx===-1){
  throw new NotFoundException("lesson not found")
  }
  this.lessons.splice(idx,1)
  return this.lessons
  
}


updateOrder(courseId:string,newOrder:number[]){
   this.coursesService.getById(courseId); 

  newOrder.forEach((id, index) => {
    const lesson = this.lessons.find((l) => l.id === id);
    if (!lesson) throw new NotFoundException(`lesson ${id} not found`);
    lesson.order = index + 1;
  });

  return this.getLessons(courseId);

  
}

}
