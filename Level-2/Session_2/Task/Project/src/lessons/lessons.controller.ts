import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Controller()
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Post('/courses/:courseId/lessons')
  create(@Param('courseId') courseId:string,@Body() body: CreateLessonDto) {
    return this.lessonsService.addLesson(courseId,body);
  }

  @Get('/courses/:courseId/lessons' )
  findAll(@Param('courseId') courseId:string) {
    return this.lessonsService.getLessons(courseId);
  }

  @Delete('/lessons/:id')
  remove(@Param('id') id: string) {
    return this.lessonsService.deleteLesson(id);
  }

  @Patch('/courses/:courseId/lessons/reorder')
  reorder(@Param('courseId') courseId:string, @Body('newOrder') newOrder :number[]){
    return this.lessonsService.updateOrder(courseId,newOrder)
  }
}
