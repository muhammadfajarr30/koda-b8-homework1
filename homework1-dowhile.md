# Algoritma

## Flowchart

```mermaid
flowchart TD
start@{shape: circle, label: "start"}
a@{shape: rect, label: "i=1" }
b@{shape: diamond, label: " i <= 4"}
c@{shape: rect, label: 'baris =""' }
d@{shape: rect, label: 'baris += "*"'}
e@{shape: rect, label: "j++"}
f@{shape: lean-r, label: "{hasil}"}
g@{shape: lean-r, label: "j<=i" }
h@{shape: rect, label: "i++" }
stop@{shape: dbl-circ, label: "stop" }

start-->a
a-->c
c-->d
d-->e
e-->g
g-- yes --> d
g-- no --> f
f-->h
h-->b
b-- yes --> c
b-- no --> stop


```
