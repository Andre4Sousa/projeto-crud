import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {}

//exemplo de como usar o PartialType para criar um DTO de atualização a partir do DTO de criação. O UpdateTaskDto herda todas as propriedades do CreateTaskDto, mas todas elas são opcionais, permitindo que apenas as propriedades que precisam ser atualizadas sejam fornecidas.