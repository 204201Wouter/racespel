class Vector2 {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    get angle() {
        return Math.atan(this.y / this.x);
    }
}

function subtractVectors(a, b) {
    return Vector2(a.x - b.x, a.y - b.y);
}

function rotateVector(vector, angle) {
    var x = vector.x * Math.cos(angle) - vector.y * Math.sin(angle);
    var y = vector.x * Math.sin(angle) + vector.y * Math.cos(angle);
    return Vector2(x, y);
}

class Rect {
    constructor(topleft, topright, bottomleft, bottomright) {
        this.topleft = topleft;
        this.topright = topright;
        this.bottomleft = bottomleft;
        this.bottomright = bottomright;
    }
}

function PointInRect(point, rect) {
    var bottomEdge = subtractVectors(rect.bottomright, rect.bottomleft);
    var angle = bottomEdge.angle;
    var newPoint = rotateVector(point, angle);
    var newTopLeft = rotateVector(rect.topleft, angle);
    var newBottomRight = rotateVector(rect.bottomRight, angle);
    return newPoint.x > newTopLeft.x && newPoint.x < newBottomRight.x && newPoint.y < newTopLeft.y && newPoint.y > newBottomRight.y
}

function RectToRectCollision(rect1, rect2) {

}