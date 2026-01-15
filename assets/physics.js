class Vector2 {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    get angle() {
        return Math.atan(this.y / this.x);
    }

    add(vector) {
        this.x += vector.x;
        this.y += vector.y;
    }

    subtract(vector) {
        this.x -= vector.x;
        this.y -= vector.y;
    }

    static addVectors(a, b) {
        return Vector2(a.x + b.x, a.y + b.y);
    }

    static subtractVectors(a, b) {
        return Vector2(a.x - b.x, a.y - b.y);
    }

    rotated(angle) {
        var newX = this.x * Math.cos(angle) - this.y * Math.sin(angle);
        var newY = this.x * Math.sin(angle) + this.y * Math.cos(angle);
        return Vector2(newX, newY);
    }

    scaled(scaleFactor) {
        return(Vector2(this.x * scaleFactor, this.y * scaleFactor));
    }

    static distance(a, b) {
        return Math.sqrt((a.x - b.x)**2, (a.y - b.y)**2);
    }

    static relativeDistance(a, b) {
        return (a.x - b.x)**2, (a.y - b.y)**2;
    }
}

class Rect {
    constructor(topLeft, topRight, bottomLeft, bottomRight) {
        this.topLeft = topLeft;
        this.topRight = topRight;
        this.bottomLeft = bottomLeft;
        this.bottomRight = bottomRight;
    }

    moveRect(vector) {
        this.topLeft.addThis(vector);
        this.topRight.addThis(vector);
        this.bottomLeft.addThis(vector);
        this.bottomRight.addThis(vector);
    }

    get cornersAsArray() {
        return [this.topLeft, this.topRight, this.bottomLeft, this.bottomRight];
    }
}

class PhysicsObject {
    constructor(hitbox, velocity, rotVelocity) {
        this.hitbox = hitbox;
        this.velocity = velocity;
        this.rotVelocity = rotVelocity;
        this.center = Vector2.addVectors(hitbox.topLeft, hitbox.bottomRight).scaled(0.5);
    }
}

function PointInRect(point, rect) {
    let bottomEdge = Vector2.subtractVectors(rect.bottomRight, rect.bottomLeft);
    let angle = bottomEdge.angle;
    let newPoint = point.rotated(angle);
    let newtopLeft = rect.topLeft.rotated(angle);
    let newbottomRight = rect.bottomRight.rotated(angle);
    return newPoint.x > newtopLeft.x && newPoint.x < newbottomRight.x && newPoint.y < newtopLeft.y && newPoint.y > newbottomRight.y
}

function ObjectCollision(obj1, obj2) {
    let obj1Corners = obj1.hitbox.cornersAsArray();
    let obj2Corners = obj2.hitbox.cornersAsArray();
    let hitLocation;
    let point;
    let cornerObj;
    let edgeObj;
    let pointFound = false;
    for (let i = 0; i < obj1Corners.length && !pointFound; i++) {
        point = obj1Corners[i];
        if (PointInRect(point, obj2.hitbox)) {
            hitLocation = point;
            cornerObj = obj1;
            edgeObj = obj2;
            pointFound = true;
        }
    }
    
    for (i = 0; i < obj2Corners.length && !pointFound; i++) {
        point = obj2Corners[i];
        if (PointInRect(point, obj1.hitbox)) {
            hitLocation = point;
            cornerObj = obj2;
            edgeObj = obj1;
            pointFound = true;
        }
    }

    if (!pointFound) return null;

    let closestCorner;
    let minDistance;
    let edgeObjCorners = edgeObj.cornersAsArray();
    for (i = 0; i < edgeObjCorners.length; i++) {
        point = edgeObjCorners[i];
        if (Vector2.relativeDistance(point, hitLocation) < minDistance) {
            minDistance = Vector2.relativeDistance(point, hitLocation);
            closestCorner = point;
        }
    }
}