import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';

@Injectable()
export class BookService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateBookInput) {
    return this.prisma.book.create({
      data,
    });
  }

  findAll() {
    return this.prisma.book.findMany();
  }

  findOne(id: string) {
    return this.prisma.book.findUnique({
      where: { id },
    });
  }

  update(data: UpdateBookInput) {
    return this.prisma.book.update({
      where: { id: data.id },
      data,
    });
  }

  async remove(id: string) {
    const deletedBook = await this.prisma.book.delete({
      where: { id },
    });
    console.log('Deleted Book:', deletedBook);
    return deletedBook;
  }
}
