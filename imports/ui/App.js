import "./App.html";
import { Template } from "meteor/templating";
import { ReactiveVar } from "meteor/reactive-var";
import Sortable from "sortablejs";

const tasks = new ReactiveVar([
  { text: "Complete Assignment", category: "Work" },
  { text: "Buy Groceries", category: "Personal" },
  { text: "Submit Today", category: "Urgent" }
]);

Template.mainContainer.helpers({
  tasks() {
    return tasks.get();
  }
});

Template.mainContainer.events({
  "submit .task-form"(event) {
    event.preventDefault();

    const text =
      event.target.taskText.value;

    const category =
      event.target.category.value;

    const currentTasks = tasks.get();

    currentTasks.push({
      text,
      category
    });

    tasks.set(currentTasks);

    event.target.taskText.value = "";
  }
});
Template.mainContainer.onRendered(function () {
  const list = this.find("ul");

  Sortable.create(list, {
    animation: 150
  });
});