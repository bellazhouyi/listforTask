document.addEventListener('DOMContentLoaded', () => {
  const externalTodoList = document.getElementById('external-todo-list');
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');

  const initialTodos = [
    '补充任务B的里程碑日期',
    '确定春节值班与发布窗口',
    '和运营确认培训计划',
  ];

  const stagedEvents = [
    {
      id: 'A-1',
      groupId: 'A',
      title: '任务A｜需求调研',
      start: '2025-12-29',
      end: '2026-01-10',
      color: '#3558d8',
    },
    {
      id: 'A-2',
      groupId: 'A',
      title: '任务A｜初版原型+PRD交互完成',
      start: '2026-01-09',
      end: '2026-01-10',
      color: '#4d73ff',
    },
    {
      id: 'A-3',
      groupId: 'A',
      title: '任务A｜技术初版内测版本完成',
      start: '2026-02-14',
      end: '2026-02-15',
      color: '#0e8f72',
    },
    {
      id: 'A-4',
      groupId: 'A',
      title: '任务A｜测试完成',
      start: '2026-03-06',
      end: '2026-03-07',
      color: '#c27a00',
    },
    {
      id: 'A-5',
      groupId: 'A',
      title: '任务A｜正式部署联调',
      start: '2026-03-16',
      end: '2026-03-17',
      color: '#b3261e',
    },
  ];

  const renderTodoItem = (text) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.textContent = text;
    li.setAttribute('data-title', text);
    externalTodoList.appendChild(li);
  };

  initialTodos.forEach(renderTodoItem);

  new FullCalendar.Draggable(externalTodoList, {
    itemSelector: '.todo-item',
    eventData(eventEl) {
      return {
        title: eventEl.dataset.title,
        duration: { days: 1 },
      };
    },
  });

  const calendar = new FullCalendar.Calendar(document.getElementById('calendar'), {
    locale: 'zh-cn',
    initialView: 'dayGridMonth',
    firstDay: 1,
    editable: true,
    droppable: true,
    eventDisplay: 'block',
    navLinks: true,
    buttonText: {
      today: '今天',
      month: '月',
      week: '周',
      day: '日',
      list: '清单',
    },
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,listMonth',
    },
    events: stagedEvents,
    eventReceive(info) {
      info.draggedEl.remove();
    },
  });

  calendar.render();

  todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = todoInput.value.trim();
    if (!text) {
      return;
    }
    renderTodoItem(text);
    todoInput.value = '';
  });
});
