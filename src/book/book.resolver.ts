import { Mutation, Query, Resolver, Args } from '@nestjs/graphql';
import { BookService } from './book.service';
import { Book } from './model/book.model';
import { UpdateBookInput } from './dto/update-book.input';
import { CreateBookInput } from './dto/create-book.input';
import { Throttle } from '@nestjs/throttler';

@Resolver()
export class BookResolver {
  constructor(private readonly bookService: BookService) {}

  @Query(() => [Book])
  findAll() {
    return this.bookService.findAll();
  }

  @Query(() => Book)
  findOne(@Args('id') id: string) {
    return this.bookService.findOne(id);
  }

  @Mutation(() => Book)
  createBook(@Args('data') data: CreateBookInput) {
    return this.bookService.create(data);
  }

  @Mutation(() => Book)
  updateBook(@Args('data') data: UpdateBookInput) {
    return this.bookService.update(data);
  }
  @Mutation(() => Book)
  removeBook(@Args('id') id: string) {
    return this.bookService.remove(id);
  }

  @Query(() => String)
  @Throttle(1, 30) // 1 request per 30 seconds
  limitedBooks() {
    const count = 1;
    return 'This is rate-limited books' + (count + 1);
  }
}
