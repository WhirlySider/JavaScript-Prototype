## Vehicle Prototype
```markdown
  We created a simple Vehicle.prototype prototype which would act as the prototype for Car and Bike objects.
  The use of new keyword was important so we could make a new context for each object
  we wanted to initilize otherwise data of new object could interfere with old object



```

## Shared Prototype Methods in Vehicles 

```markdown
  Some functions like start() stop() accelerate() were defined in the original
  prototype vehicle so they could be inherited
```

### Achieving Inheritance
```markdown
  Object.create() was used for inheritance and then its reference was assigned
  to relevent object.protortype
```
## Parent Constructor
```markdown
  The use of .call() was important to call the parent function because it helps
  send current object context into parent constructor
```
# Method Overriding
```markdown
  Method Overriding was done on CAR object specifically in the displayInfo
```

# Prototype Chain
```markdown
  Shared functions were only defined in parent prototype Vehicles so when the
  inheritors Car and Bike tried to use them the concept of prototype chaining
  was used
```


