import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-my-method',
  styleUrl: './my-method.css',
  templateUrl: './my-method.html',
})
export class MyMethod {
  protected readonly groups = [
    {
      id: 'definition',
      title: 'Постановка задачи',
      skills: [
        {
          title: 'Разобрать задачу',
          name: 'razobrat-zadachu',
          outcome: 'Текущее поведение, карта затронутых мест, список открытых вопросов',
          owner: 'Аналитик или разработчик',
        },
        {
          title: 'Описать поведение',
          name: 'opisat-povedenie',
          outcome: 'Утверждённая спека со сценариями и зарисовками',
          owner: 'Владелец продукта',
        },
      ],
    },
    {
      id: 'delivery',
      title: 'План и реализация',
      skills: [
        {
          title: 'Разложить работу',
          name: 'razlozhit-rabotu',
          outcome: 'Порядок работ и проверок, границы изменений, зависимости',
          owner: 'Технический владелец',
        },
        {
          title: 'Изменить и проверить',
          name: 'izmenit-i-proverit',
          outcome: 'Изменение и доказательства по конкретной ревизии',
          owner: 'Исполнитель',
        },
      ],
    },
    {
      id: 'acceptance',
      title: 'Приёмка и разбор',
      skills: [
        {
          title: 'Принять результат',
          name: 'prinyat-rezultat',
          outcome: 'Независимый вердикт на нужной сборке и среде',
          owner: 'Принимающий',
        },
        {
          title: 'Разобрать прогон',
          name: 'razobrat-progon',
          outcome: 'Один измеримый эксперимент на следующий раз',
          owner: 'Исполнитель ведёт разбор',
        },
      ],
    },
    {
      id: 'coordination',
      title: 'Если задач несколько',
      skills: [
        {
          title: 'Вести задачи к релизу',
          name: 'vesti-reviziyu',
          outcome: 'Одна цель релиза, очередь задач, зависимости и владелец каждой задачи',
          owner: 'Координатор релиза',
        },
      ],
    },
  ];
}
