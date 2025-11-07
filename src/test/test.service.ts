import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Test } from './entities/test.entity';
import { CreateTestDto } from './dto/create-test.dto';
import { UpdateTestDto } from './dto/update-test.dto';

@Injectable()
export class TestService {
  constructor(
    @InjectRepository(Test)
    private testRepository: Repository<Test>,
  ) {}

  create(createTestDto: CreateTestDto) {
    const test = this.testRepository.create(createTestDto);
    return this.testRepository.save(test);
  }

  findAll() {
    return this.testRepository.find();
  }

  findOne(id: number) {
    return this.testRepository.findOneBy({ id });
  }

  async update(id: number, updateTestDto: UpdateTestDto) {
    await this.testRepository.update(id, updateTestDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.testRepository.delete(id);
    return { message: `Deleted id ${id}` };
  }
}
