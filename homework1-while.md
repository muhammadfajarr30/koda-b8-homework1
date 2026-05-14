# Algoritma

## Flowchart

```mermaid
flowchart TD
start@{shape: circle, label: "start"}
a@{shape: rect, label: "i=1" }
b@{shape: rect, label: "j=1"}
c@{shape: lean-r, label: "j<=i"}
d@{shape: diamond, label: " i <= 4"}
e@{shape: rect, label: 'baris =""' }
f@{shape: rect, label: 'baris += "*"'}
g@{shape: rect, label: "i++"}
h@{shape: lean-r, label: "{hasil}"}
i@{shape: rect, label: "j++"}
stop@{shape: dbl-circ, label: "stop"}



start-->a
a-->d
g-->d
d--yes-->e
d-- no -->stop
e-->b
b-->c
c--yes--> f
c-- no -->h
f-->i
i-->c
h--> g

```
